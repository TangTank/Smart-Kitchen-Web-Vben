import type { FormSchemaGetter } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { getPopupContainer } from '@vben/utils';

import { getDictOptions } from '#/utils/dict';
import { renderDict } from '#/utils/render';

/** 查询表单 */
export const querySchema: FormSchemaGetter = () => [
  {
    component: 'Input',
    fieldName: 'materialCode',
    label: '物料编码(对接ERP/采购)',
  },
  {
    component: 'Input',
    fieldName: 'materialName',
    label: '标准名称(如:土豆,极鲜酱油)',
  },
  {
    component: 'Select',
    fieldName: 'materialsType',
    label: '大类: 1-主食, 5-肉类, 10-蔬菜, 15-水产类, 20-蛋类, 25-豆制品,30-干货类, 35-油脂类, 40-水果类, 45-乳制品类, 99-调料/辅料',
    componentProps: {
      getPopupContainer,
      options: getDictOptions('sk_materials_type'),
    },
  },
  {
    component: 'Select',
    fieldName: 'standardUnit',
    label: '标准计价单位(如:千克,升)',
    componentProps: {
      getPopupContainer,
      options: getDictOptions('sk_materials_unit'),
    },
  },
  {
    component: 'Input',
    fieldName: 'lossRate',
    label: '默认损耗率%(如去皮损耗20%)',
  },
  {
    component: 'Input',
    fieldName: 'calories',
    label: '每100g/ml卡路里',
  },
  {
    component: 'Input',
    fieldName: 'isAllergen',
    label: '是否过敏源(0否 1是)',
  },
  {
    component: 'Input',
    fieldName: 'status',
    label: '状态(0正常 1停用)',
  },
];

/** 表格列配置 */
export const columns: VxeGridProps['columns'] = [
  { type: 'checkbox', width: 60 },
  {
    title: '物料ID',
    field: 'materialId',
  },
  {
    title: '物料编码(对接ERP/采购)',
    field: 'materialCode',
  },
  {
    title: '标准名称(如:土豆,极鲜酱油)',
    field: 'materialName',
  },
  {
    title: '大类: 1-主食, 5-肉类, 10-蔬菜, 15-水产类, 20-蛋类, 25-豆制品,30-干货类, 35-油脂类, 40-水果类, 45-乳制品类, 99-调料/辅料',
    field: 'materialsType',
    slots: {
      default: ({ row }) => {
        return renderDict(row.materialsType, 'sk_materials_type');
      },
    },
  },
  {
    title: '标准计价单位(如:千克,升)',
    field: 'standardUnit',
    slots: {
      default: ({ row }) => {
        return renderDict(row.standardUnit, 'sk_materials_unit');
      },
    },
  },
  {
    title: '默认损耗率%(如去皮损耗20%)',
    field: 'lossRate',
  },
  {
    title: '每100g/ml卡路里',
    field: 'calories',
  },
  {
    title: '是否过敏源(0否 1是)',
    field: 'isAllergen',
  },
  {
    title: '状态(0正常 1停用)',
    field: 'status',
  },
  {
    title: '备注',
    field: 'remark',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    resizable: false,
    width: 'auto',
  },
];

/** 弹窗表单 */
export const modalSchema: FormSchemaGetter = () => [
  {
    label: '主键',
    fieldName: 'materialId',
    component: 'Input',
    dependencies: {
      show: () => false,
      triggerFields: [''],
    },
  },
  {
    label: '物料编码(对接ERP/采购)',
    fieldName: 'materialCode',
    component: 'Input',
    rules: 'required',
  },
  {
    label: '标准名称(如:土豆,极鲜酱油)',
    fieldName: 'materialName',
    component: 'Input',
    rules: 'required',
  },
  {
    label: '大类: 1-主食, 5-肉类, 10-蔬菜, 15-水产类, 20-蛋类, 25-豆制品,30-干货类, 35-油脂类, 40-水果类, 45-乳制品类, 99-调料/辅料',
    fieldName: 'materialsType',
    component: 'RadioGroup',
    rules: 'required',
    componentProps: {
      getPopupContainer,
      options: getDictOptions('sk_materials_type'),
    },
  },
  {
    label: '标准计价单位(如:千克,升)',
    fieldName: 'standardUnit',
    component: 'RadioGroup',
    rules: 'required',
    componentProps: {
      getPopupContainer,
      options: getDictOptions('sk_materials_unit'),
    },
  },
  {
    label: '默认损耗率%(如去皮损耗20%)',
    fieldName: 'lossRate',
    component: 'Input',
  },
  {
    label: '每100g/ml卡路里',
    fieldName: 'calories',
    component: 'Input',
  },
  {
    label: '是否过敏源(0否 1是)',
    fieldName: 'isAllergen',
    component: 'Input',
  },
  {
    label: '状态(0正常 1停用)',
    fieldName: 'status',
    component: 'Input',
  },
  {
    label: '备注',
    fieldName: 'remark',
    component: 'Textarea',
  },
];
